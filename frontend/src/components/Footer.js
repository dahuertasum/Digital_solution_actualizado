
import React from "react";
import '../style/Footer.css';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src="/img/logo.png" alt="Logo" className="footer-logo" />
        <p>DIGITAL PRODUCTS SAS</p>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-contact">
        <div className="contact-item">
          <span className="icon">📧</span>
          <p>correo@digitalproducts.com</p>
        </div>
        <div className="contact-item">
          <span className="icon">📞</span>
          <p>+57 300 000 0000</p>
        </div>
        <div className="contact-item">
          <span className="icon">📍</span>
          <p>Calle 123 #45-67, Bogotá, Colombia</p>
        </div>
      </div>

      <nav className="footer-links">
        <a href="#">Trabaja con nosotros</a>
        <a href="#">Nuestros Aliados</a>
        <a href="#">Productos y servicios</a>
        <a href="#">Oficinas</a>
      </nav>
    </footer>
  );
}
