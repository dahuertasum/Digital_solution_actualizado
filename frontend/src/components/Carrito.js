import { useCart } from "../context/CartContext";
import "../style/Carrito.css";

function Carrito() {

    const {
        carrito,
        eliminarProducto,
        aumentarCantidad,
        disminuirCantidad,
        vaciarCarrito
    } = useCart();

    const total = carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
    );
    const finalizarCompra = async () => {

        const token = localStorage.getItem("token");

        const venta = {

            fecha_venta: new Date().toISOString().split("T")[0],

            id_clientes: 2,

            id_usuarios: 2,

            metodo_pago: "Efectivo",

            total: total,

            productos: carrito.map(item => ({

                id_producto: item.id,

                cantidad: item.cantidad,

                precio: item.precio

            }))

        };

        try {

            const respuesta = await fetch(
                "http://localhost:5000/finalizar-compra",
                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json",

                        Authorization: `Bearer ${token}`

                    },

                    body: JSON.stringify(venta)

                }

            );

            const data = await respuesta.json();
            if (respuesta.ok){
                vaciarCarrito();
                alert(data.mensaje);
            } else{
                alert(data.error);
            }

           

        }

        catch(error){

            console.log(error);

            alert("Error al finalizar compra");

        }

    }





    const formatearPrecio = (valor) => {
        return valor.toLocaleString("es-CO", {
            style: "currency",
            currency: "COP",
            minimumFractionDigits: 0
        });
    };
    

    return (

        <div className="contenedor-carrito">

            <h1>🛒 Mi Carrito</h1>

            {carrito.length === 0 && (
                <h2>Tu carrito está vacío.</h2>
            )}

            {carrito.map((item) => (

                <div
                    className="card-carrito"
                    key={item.id}
                >

                    <img
                        src={item.imagen}
                        alt={item.nombre}
                        className="imagen-carrito"
                    />

                    <div className="info-carrito">

                        <h3>{item.nombre}</h3>

                        <p className="precio">
                            {formatearPrecio(item.precio)}
                        </p>

                        <div className="cantidad">

                            <button
                                onClick={() => disminuirCantidad(item.id)}
                            >
                                -
                            </button>

                            <span>{item.cantidad}</span>

                            <button
                                onClick={() => aumentarCantidad(item.id)}
                            >
                                +
                            </button>

                        </div>

                    </div>

                    <button
                        className="btn-eliminar"
                        onClick={() => eliminarProducto(item.id)}
                    >
                        🗑️
                    </button>

                </div>

            ))}

            <div className="total">

                <h2>
                    Total: {formatearPrecio(total)}
                </h2>

                <button className="btn-finalizar" onClick={finalizarCompra} >
                    Finalizar compra
                </button>

            </div>

        </div>

    );
}

export default Carrito;