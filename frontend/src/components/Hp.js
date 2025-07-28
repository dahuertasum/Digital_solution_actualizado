import React from "react";

import Productos from "./Productos";
import Buscador from '../components/Buscador';
import Hp1 from '../img/Portatiles/Hp/Hp1.jpg';
import Hp1atras from '../img/Portatiles/Hp/Hp1atras.jpg';
import Hp2 from '../img/Portatiles/Hp/Hp2.jpg';
import Hp2atras from '../img/Portatiles/Hp/Hp2atras.jpg';
import Hp3 from '../img/Portatiles/Hp/Hp3.jpg';
import Hp3atras from '../img/Portatiles/Hp/Hp3atras.jpg';
import Hp4 from '../img/Portatiles/Hp/Hp4.jpg';
import Hp4atras from '../img/Portatiles/Hp/Hp4atras.jpg';
import Hp5 from '../img/Portatiles/Hp/hp5.jpg';
import Hp5atras from '../img/Portatiles/Hp/hp5atras.jpg';
import Hp6 from '../img/Portatiles/Hp/Hp6.jpg';
import Hp6atras from '../img/Portatiles/Hp/Hp6atras.jpg';
import Hp7 from '../img/Portatiles/Hp/Hp7.jpg';
import Hp7atras from '../img/Portatiles/Hp/Hp7atras.jpg';
import Hp8 from '../img/Portatiles/Hp/Hp8.jpg';
import Hp8atras from '../img/Portatiles/Hp/Hp8atras.jpg';
import productos from '../data/productos.json';

export const productosHp = productos.filter(producto =>
  producto.nombre.toLowerCase().includes("hp")
);

export const imagenesHp = {
  17:{ imagen: Hp1, segunda: Hp1atras},
  18:{ imagen: Hp2, segunda: Hp2atras},
  19:{ imagen: Hp3, segunda: Hp3atras },
  20:{ imagen: Hp4, segunda: Hp4atras },
  21:{ imagen: Hp5, segunda: Hp5atras },
  22:{ imagen: Hp6, segunda: Hp6atras },
  23:{ imagen: Hp7, segunda: Hp7atras },
  24:{ imagen: Hp8, segunda: Hp8atras }
};



const Hp = ({ agregarCarito, busquedad, setBusquedad }) => {

    



    const productoFiltrados = productosHp.filter(producto =>
        producto.nombre.toLowerCase().includes(busquedad.toLowerCase())
    );

    return (
        <div>
           <Buscador busquedad={busquedad} setBusquedad={setBusquedad} />
      
          <div className='cont-asus'>
            <h2>Portátiles Hp</h2>
            <Productos
            lista={productoFiltrados}
            agregarCarito={agregarCarito}
            imagenes={imagenesHp}
            />
          </div>
        </div>
      );
    }

export default Hp;