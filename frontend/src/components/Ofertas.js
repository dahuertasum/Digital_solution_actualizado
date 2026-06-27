import React from "react";
import productos from '../data/productos.json';
import '../style/Ofertas.css';

import { imagenesAsus } from "./Asus";
import { imagenesAcer } from "./Acer";
import { imagenesHp } from "./Hp";

function Ofertas(agregarCarito) {
  const productosEnOferta = productos.filter(p => p.oferta === true);
  const imagenes = { ...imagenesAsus, ...imagenesAcer, ...imagenesHp };

  const formatearPrecio = (valor) => {
    return valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0
    });
  };

  return (
    <div className="ofertas-container">
      <h2 className="ofertas-titulo">🔥 Ofertas Especiales 🔥</h2>

      <div className="ofertas-grid">
        {productosEnOferta.map(producto => (
          <div key={producto.id} className="oferta-card">
            <img
              src={imagenes[producto.id].imagen}
              alt={producto.nombre}
              className="oferta-imagen"
            />
            <h3 className="oferta-nombre">{producto.nombre}</h3>
            <p className="precio-original">Precio: {formatearPrecio(producto.precio)}</p>
            <p className="precio-final">Precio Final:  {formatearPrecio(producto.precioDescuento)}%</p>
            <div className="container-add">
                <button className="boton-agregar" onClick={() => agregarCarito(producto)}>
                    Añadir al Carrito
                </button>


            </div>
            
            
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ofertas;
