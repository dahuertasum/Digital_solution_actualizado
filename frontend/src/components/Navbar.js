import React from 'react';
import { Link } from 'react-router-dom';
import '../style/Navbar.css'; 
import logo from '../img/logo.png';
import Asus from '../components/Asus';
import Acer from '../components/Acer';

const Navbar = () => {
  return (
    <nav className="navbar">
      
      <img  className='logo' src={logo} alt='logo-empresaial'/>
      
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li className='submenu'><Link to="/productos">Productos</Link>
          <ul>
            <li><Link to="/asus">Asus</Link></li>
            <li><Link to="/acer">Acer</Link></li>
            <li><Link to="/hp">HP</Link></li>
          </ul>
        </li>
        <li><Link to="/categorias">Categorias</Link>
          <ul>
            <li><Link to="/asus">Sistema Operativos</Link></li>
            <li><Link to="/asus">Antivirus y Seguridad</Link></li>
            <li><Link to="/asus">Licencias y activadores</Link></li>

          </ul>
        
        
        
        
        </li>
        <li><Link to="/ofertas">Ofertas</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        <li><Link to="/carrito">🛒Carrito</Link></li>
        <li><Link to="/loginpage">Login</Link></li>

      </ul>
    </nav>
  );
};

export default Navbar;
