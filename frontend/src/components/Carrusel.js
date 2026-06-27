import React, { useRef } from 'react';
import TorreLogo from '../img/PcGamer/logos/torre1.jpg';
import LogoFuente from  '../img/PcGamer/logos/fuentelogo1.jpg'
import LogoMonitor from '../img/PcGamer/logos/monitorlogo.jpg'
import Laptop from '../img/PcGamer/logos/laptop.jpg'
import Teclado from '../img/PcGamer/logos/teclado.jpg'
import Audifonos from '../img/PcGamer/logos/audifonos.jpg'
import Mouse from '../img/PcGamer/logos/mouse.jpg'
import '../style/Incicio.css';

const Carrusel = () => {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    if (trackRef.current) {
      const scrollAmount = 300; // Ajusta cuántos px se mueve
      trackRef.current.scrollBy({ 
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="carousel-container">
      <button className="carousel-btn prev" onClick={() => scroll('prev')}>‹</button>

      <div className="carousel-track" ref={trackRef}>
        <div className="card-category category-Combo">
          <img className="chasis" src={TorreLogo} alt="log-chasis"/>    
          <p>Combos</p>
        </div>

        <div className="card-category category-Fuentes">
          <img className="chasis" src={LogoFuente} alt="log-chasis"/>
          <p>Fuentes</p>
        </div>

        <div className="card-category category-Monitores">
          <img className="chasis" src={LogoMonitor} alt="log-chasis"/>
          <p>Monitores</p>
        </div>

        <div className="card-category category-Laptops">
          <img className="chasis" src={Laptop} alt="log-chasis"/>
          <p>Laptops</p>
        </div>

        <div className="card-category category-Laptops">
          <img className="chasis" src={Teclado} alt="log-chasis"/>
          <p>Teclado Gamer</p>
        </div>


        <div className="card-category category-Laptops">
          <img className="chasis" src={Audifonos} alt="log-chasis"/>
          <p>Audifonos</p>
        </div>
         <div className="card-category category-Laptops">
          <img className="chasis" src={Mouse} alt="log-chasis"/>
          <p>Mouse</p>
        </div>





      </div>

      <button className="carousel-btn next" onClick={() => scroll('next')}>›</button>
    </div>
  );
};

export default Carrusel;
