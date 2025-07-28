import React from "react";
import axios from 'axios';
import { useEffect, useState } from 'react';
import Buscador from '../components/Buscador';
import Productos from "./Productos";
import '../style/Incicio.css';
import { productosAsus } from "./Asus";
import { productosAcer } from "./Acer";
import { productosHp } from "./Hp";
import {imagenesAsus} from "./Asus";
import {imagenesAcer} from "./Acer";
import {imagenesHp} from "./Hp";
import TorreLogo from '../img/PcGamer/logos/torre1.jpg';
import LogoMonitor from '../img/PcGamer/logos/monitorlogo.jpg'
import LogoFuente from '../img/PcGamer/logos/fuentelogo1.jpg'




const Inicio = ({ busquedad, setBusquedad, carrito, eliminarCarito, agregarCarito }) => {
  // Unir todos los productos
  const todosLosProductos = [...productosAsus, ...productosAcer, ...productosHp];
  const imagenes = {...imagenesAsus,...imagenesAcer,...imagenesHp};
  
  

  // Filtro por búsqueda
  const productosFiltradoss = todosLosProductos.filter(producto =>
    producto.nombre.toLowerCase().includes(busquedad.toLowerCase())
  );
  const [productos, setProductos] = useState([]);
  useEffect(() => {
    axios.get("http://127.0.0.1:5000/productos")
      .then(res => {
        setProductos(res.data);
      })
      .catch(err => {
        console.error("Error al obtener productos", err);
      });
  }, []);



  return (
    
    <>
      
      

      
        
      <section className="container top-categories">
        <h1 className="title-principal">Los mejores Productos</h1>
        <div className="container-gamer">

          <div className="card-category category-Combo">
            <img
            className="chasis"
            src={TorreLogo}
            alt="log-chasis"/>    
            
      

            <p>Combos</p>

          </div>
          <div className="card-category category-Fuentes">
            <img              
            className="chasis"
            src={LogoFuente}
            alt="log-chasis"/>
            <p>Fuentes</p>

          </div>
          <div className="card-category category-Monitores">
            <img
            className="chasis"
            src={LogoMonitor}
            alt="log-chasis"/>
            <p>Monitores</p>

          </div>

        </div>



      </section>
      <Buscador busquedad={busquedad} setBusquedad={setBusquedad} />



      
      
   
      <div className="cont-pr">
      <Productos lista={productosFiltradoss} agregarCarito={agregarCarito} imagenes={imagenes} />


      </div>

      

      <div className='carrito'>
        <ul>
          {carrito.map((p, i) => (
            <li className='list' key={i}>
              {p.nombre} - {p.precio}
              <button className='delete-button' onClick={() => eliminarCarito(i)}>
                Eliminar Producto
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Inicio;
