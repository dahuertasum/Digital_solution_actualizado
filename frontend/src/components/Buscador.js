import React from "react";


function Buscador({ busquedad, setBusquedad }) {
    return (
      <div className='contenedor-input'>
        <input
          className='input-busquedad'
          type='text'
          placeholder='Buscar producto'
          value={busquedad}
          onChange={(e) => setBusquedad(e.target.value)}
        />
      </div>
    );
  }
  
  export default Buscador;