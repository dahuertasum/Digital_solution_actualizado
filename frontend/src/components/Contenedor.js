import React from "react";
import '../style/Contenedor.css';
import Logoasus from '../img/Marcas/asus.jpg';
import Logoacer from '../img/Marcas/acer.jpg';
import LogoFhp from '../img/Marcas/hp.jpg';
import Logoapple from '../img/Marcas/apple.jpg';






export default function Contenedor() {
  return (
    <section className="contenedor">
      {/* 🔥 Sección Ofertas y Ecosistema */}
       <div className="menu_cantainer">
            <div className="box red-box">
                <div className="icon-left">
                    <svg 
                        xmlns="http://www.w3.org/2000/svg"
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="orange"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ marginRight: "10px" }}
                    >
                        <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                </div>
                <div className="content">
                    <a href="/ofertas" className="ofertas-btn">
                        <h2 className="parrafo-menu">
                            NO TE PIERDAS NUESTRAS GRANDES <span>OFERTAS</span>
                        </h2>
                    
                    
                    
                    </a>                    
                    
                </div>
                <div className="icon-right">
                    
                    
                </div>
            </div>
            <di className="menu_text">
                <p>
                    Encontraras ofertas para todo nuestro catálogo de servicios, según ofertas de mayoristas o bajo demanda. 
                    Aplica términos y restricciones.
                </p>


            </di>

            <div className="box green-box">
                <div className="icon-left">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="green"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        >
                        <path d="M21 12c0-4.97-4.03-9-9-9-2.64 0-5.03 1.14-6.66 2.95M3 12c0 4.97 4.03 9 9 9 2.64 0 5.03-1.14 6.66-2.95"/>
                        <polyline points="3.5 8 6 5.5 8.5 8"/>
                        <polyline points="20.5 16 18 18.5 15.5 16"/>
                        <polyline points="8 21 12 17 16 21"/>
                    </svg>




                </div>
                <div className="content">
                    <h2 className="parrafo-menu">
                        CONOCE TODO NUESTRO <span>ECOSISTEMA</span>
                    </h2>
                   
                </div>
                <div className="icon-right">🔄</div>
            </div>

             <di className="menu_text">
                <p>
                        Encontrarás todos los productos reacondicionados. Te garantizamos la reutilidad del equipo.
                        Todos los equipos han sido probados y sometidos a diferentes test.
                </p>


            </di>






        </div>
        

        {/* 🔵 Nueva sección de marcas */}
        <h2 className="brands-title">Trabajamos con nuestras marcas:</h2>

        <div className="brands-container">
            {/* 🔴 Tarjeta ASUS */}
            <a href="/asus" className="ofertas-btn">
                <div className="brand-card asus ">
                    <img className="imagnes-container" src={Logoasus} alt="ASUS logo" />
                    <div className="brand-info">
                        <h3>ASUS</h3>
                        <p>
                            ASUS es una empresa taiwanesa líder en tecnología, reconocida por sus laptops, placas base, tarjetas gráficas y equipos gamer de alto rendimiento.
                            Destaca por su innovación y calidad en productos para usuarios exigentes.
                        </p>
                    </div>
                </div>
            
            
            
            
            </a>
            

            {/* 🔵 Tarjeta HP */}
            <a href="/hp" className="ofertas-btn">
                <div className="brand-card hp ">
                    <img className="imagnes-container" src={LogoFhp} alt="HP logo" />
                    <div className="brand-info">
                        <h3>HP</h3>
                        <p>
                        HP (Hewlett-Packard) es una de las compañías tecnológicas más reconocidas del mundo. Fabrica laptops, impresoras y soluciones empresariales, 
                        ofreciendo equipos confiables para el hogar, la oficina y la educación.
                        </p>
                    </div>
                </div>



            </a>
            
            



            {/*  Tarjeta Acer */}
             <a href="/acer" className="ofertas-btn">
                <div className="brand-card acer ">
                    <img className="imagnes-container" src={Logoacer} alt="HP logo" />
                    <div className="brand-info">
                        <h3>Acer</h3>
                        <p>
                        Acer es una marca taiwanesa especializada en computadoras portátiles, monitores y productos de gaming. 
                        Es conocida por su excelente relación calidad-precio y por ofrecer dispositivos accesibles e innovadores.
                        </p>
                    </div>
                </div>             
             
             
             
             </a>
            
            

             {/*  Tarjeta Apple */}
            <div className="brand-card apple ">
                <img className="imagnes-container" src={Logoapple} alt="HP logo" />
                <div className="brand-info">
                    <h3>Apple</h3>
                    <p>
                    Apple: Empresa tecnológica estadounidense reconocida por su innovación y diseño premium. Fabrica dispositivos como MacBook, iPhone, iPad y Apple Watch, y desarrolla servicios como iCloud, Apple Music y App Store, 
                    destacándose por su ecosistema integrado y la fidelidad de sus usuarios.
                    </p>
                </div>
            </div>









        </div>
    </section>
  );
}
