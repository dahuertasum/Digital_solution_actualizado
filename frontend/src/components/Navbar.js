import { Link } from 'react-router-dom';
import { useCart } from "../context/CartContext";
import logo from '../img/logo.png';
import '../style/Navbar.css';

const Navbar = () => {
  const { carrito } = useCart();

  
  return (
    <nav className="navbar">
      
      {/* Logo a la izquierda */}
      <div className="navbar-logo">
        <img className="logo" src={logo} alt='logo-empresarial' />
      </div>

      {/* Links al centro */}
      <ul className="nav-links">
        <li><Link to="/Inicio">Inicio</Link></li>
        <li className='submenu'><Link to="/Productos">Productos</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>

      {/* Registro/Login a la derecha */}
      <div className='nav-registre'>
        <Link to="/loginpage" className="login">Log in</Link>
        <Link to="/registro" className="signup">Sign up</Link>
        <Link to="/carrito">🛒 {carrito.reduce((acc,p)=>acc+p.cantidad,0)}</Link>
        
        
      </div>
    </nav>
  );
};

export default Navbar;
