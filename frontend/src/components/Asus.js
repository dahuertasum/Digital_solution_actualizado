import React from 'react';
import Productos from './Productos';
import Buscador from '../components/Buscador';
import '../style/Asus.css';

import Asus1 from '../img/Portatiles/Asus/Asus1.jpg';
import Asus1atras from '../img/Portatiles/Asus/asus1atras.jpg';
import Asus2 from '../img/Portatiles/Asus/Asus2.jpg';
import Asus2atras from '../img/Portatiles/Asus/Asus2atras.jpg';
import Asus3 from '../img/Portatiles/Asus/Asus3.jpg';
import Asus3atras from '../img/Portatiles/Asus/Asus3atras.jpg';
import Asus4 from '../img/Portatiles/Asus/Asus4.jpg';
import Asus4atras from '../img/Portatiles/Asus/Asus4atras.jpg';
import Asus5 from '../img/Portatiles/Asus/Asus5.jpg';
import Asus5atras from '../img/Portatiles/Asus/Asus5atras.jpg';
import Asus6 from '../img/Portatiles/Asus/Asus6.jpg';
import Asus6atras from '../img/Portatiles/Asus/Asus6atras.jpg';
import Asus7 from '../img/Portatiles/Asus/Asus7.jpg';
import Asus7atras from '../img/Portatiles/Asus/Asus7atras.jpg';
import Asus8 from '../img/Portatiles/Asus/Asus8.jpg';
import Asus8atras from '../img/Portatiles/Asus/Asus8atras.jpg';

import productos from '../data/productos.json'; // Importa todos los productos

//  Filtra solo los productos Asus
export const productosAsus = productos.filter(producto =>
  producto.nombre.toLowerCase().includes("asus")
);




//  Imágenes asociadas
export const imagenesAsus = {
  1:{ imagen: Asus1, segunda: Asus1atras },
  2:{ imagen: Asus2, segunda: Asus2atras },
  3:{ imagen: Asus3, segunda: Asus3atras },
  4:{ imagen: Asus4, segunda: Asus4atras },
  5:{ imagen: Asus5, segunda: Asus5atras },
  6:{ imagen: Asus6, segunda: Asus6atras },
  7:{ imagen: Asus7, segunda: Asus7atras },
  8:{ imagen: Asus8, segunda: Asus8atras }
};


const Asus = ({ agregarCarito, busquedad, setBusquedad }) => {
  const productoFiltrados = productosAsus.filter(producto =>
    producto.nombre.toLowerCase().includes(busquedad.toLowerCase())
  );

  return (
    <div>
      <Buscador busquedad={busquedad} setBusquedad={setBusquedad} />
      <h2 className='title-asus'>Portátiles Asus</h2>

      <div className='cont-asus'>
        
        <Productos
          lista={productoFiltrados}
          agregarCarito={agregarCarito}
          imagenes={imagenesAsus}
        />
      </div>
    </div>
  );
};

export default Asus;
