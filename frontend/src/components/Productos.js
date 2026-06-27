import { useCart } from "../context/CartContext";
import '../style/Productos.css';

function Productos({ lista, agregarCarito, imagenes }) {

  const formatearPrecio = (valor) => {
    return valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0
    });
  };
  const { agregarProducto } = useCart();

  return (
    <div className="galeria">
      {lista.map((item) => (
        <div className="producto" key={item.id}>

          {item.oferta && (
            <span className="etiqueta-oferta animate-fadeIn">¡OFERTA!</span>
          )}
          {item.nuevo && (
            <span className="etiqueta-nuevo animate-fadeIn">NUEVO</span>
          )}

          <div className="producto-imagen-container">
            {imagenes && imagenes[item.id] && (
              <>
              <img className="img-1" src={imagenes[item.id].imagen} alt={item.nombre} />
              <img className="img-2" src={imagenes[item.id].segunda} alt={item.nombre} />
              </>
            )}
          </div>

          <h3>{item.nombre}</h3> 

          {item.oferta ? ( //eso equivale a un if 
            <p>
              
              <span className="precio-oferta">{formatearPrecio(item.precio)}</span>
              <span className="precio-descuento">{formatearPrecio(item.precioDescuento)}</span>{" "}
              
            </p>
          ) : ( // eso equivale a un else
            <p className="precio-normal">{formatearPrecio(item.precio)}</p>
          )}

          <button className="boton-agregar" onClick={() => agregarProducto({ ...item,imagen: imagenes[item.id].imagen})}
          >
            Añadir al Carrito
          </button>
        </div>
      ))}
    </div>
  );
}

export default Productos;
