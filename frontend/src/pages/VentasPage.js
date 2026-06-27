import { useEffect, useState } from "react";
import "../style/CrearVentas.css";

function VentasPage() {

    const [ventas, setVentas] = useState([]);

    useEffect(() => {

        const obtenerVentas = async () => {

            try {

                const token = localStorage.getItem("token");

                const respuesta = await fetch("http://localhost:5000/ventas", {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                });

                const data = await respuesta.json();

                setVentas(data);

            }

            catch(error){

                console.log(error);

            }

        };

        obtenerVentas();

    }, []);

    return (

        <div className="ventas-list">

            <h2>Historial de Ventas</h2>

            <table className="tabla-ventas">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Fecha</th>
                        <th>Cliente</th>
                        <th>Total</th>
                        <th>Método</th>
                        <th>Usuario</th>
                    </tr>

                </thead>

                <tbody>

                    {ventas.map((venta) => (

                        <tr key={venta.id_venta}>

                            <td>{venta.id_venta}</td>
                            <td>{venta.fecha_venta}</td>
                            <td>{venta.id_clientes}</td>
                            <td>${venta.total.toLocaleString()}</td>
                            <td>{venta.metodo_pago}</td>
                            <td>{venta.id_usuarios}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default VentasPage;