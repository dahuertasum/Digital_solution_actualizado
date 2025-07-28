import React from "react";
import '../style/Acer.css';
import Acer1 from '../img/Portatiles/Acer/Acer1.jpg';
import Ace1atras from '../img/Portatiles/Acer/Acer1atras.jpg';
import Acer2 from '../img/Portatiles/Acer/Acer2.jpg';
import Acer2atras from '../img/Portatiles/Acer/Acer2atras.jpg';
import Acer3 from '../img/Portatiles/Acer/Acer3.jpg';
import Acer3atras from '../img/Portatiles/Acer/Acer3atras.jpg';
import Acer4 from '../img/Portatiles/Acer/Acer4.jpg';
import Acer4atras from '../img/Portatiles/Acer/Acer4atras.jpg';
import Acer5 from '../img/Portatiles/Acer/Acer5.jpg';
import Acer5atras from '../img/Portatiles/Acer/Acer5atras.jpg';
import Acer6 from '../img/Portatiles/Acer/Acer6.jpg';
import Acer6atras from '../img/Portatiles/Acer/Acer6atras.jpg';
import Acer7 from '../img/Portatiles/Acer/Acer7.jpg';
import Acer7atras from '../img/Portatiles/Acer/Acer7atras.jpg';
import Acer8 from '../img/Portatiles/Acer/Acer8.jpg';
import Acer8atras from '../img/Portatiles/Acer/Acer8atras.jpg';
import Productos from './Productos';
import Buscador from "./Buscador";
import productos from '../data/productos.json'; // Importa todos los productos

//  Filtra solo los productos Acer
export const productosAcer = productos.filter(producto =>
    producto.nombre.toLowerCase().includes("acer")
  );

export const imagenesAcer = {
  9:{ imagen: Acer1, segunda: Ace1atras },
  10:{ imagen: Acer2, segunda: Acer2atras },
  11:{ imagen: Acer3, segunda: Acer3atras },
  12:{ imagen: Acer4, segunda: Acer4atras },
  13:{ imagen: Acer5, segunda: Acer5atras },
  14:{ imagen: Acer6, segunda: Acer6atras },
  15:{ imagen: Acer7, segunda: Acer7atras },
  16:{ imagen: Acer8, segunda: Acer8atras }
};


const Acer = ({ agregarCarito, busquedad, setBusquedad }) => {
    
    const productoFiltrados = productosAcer.filter(producto =>
        producto.nombre.toLowerCase().includes(busquedad.toLowerCase())
      );
    
      return (
        <div>
           <Buscador busquedad={busquedad} setBusquedad={setBusquedad} />
           <h2 className='title-acer'>Portátiles Acer</h2>
      
          <div className='cont-acer'>
            
            <Productos lista={productoFiltrados}
             agregarCarito={agregarCarito} 
             imagenes={imagenesAcer}/>
          </div>
        </div>
      );
    }
export default Acer;