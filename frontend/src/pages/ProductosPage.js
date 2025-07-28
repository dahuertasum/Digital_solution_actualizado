import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import '../style/ProductosPage.css';

function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    const obener_productos = async () => {
      try {
        const token = localStorage.getItem("token");
        const responde = await fetch("http://localhost:5000/productos", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!responde.ok) {
          throw new Error("Error al obtener los productos");
        }
        const data = await responde.json();
        setProductos(data);
      } catch (error) {
        console.error(error);
      }
    };
    obener_productos();
  }, []);

  const irACrearProducto = () => {
    navigate("/crear-producto");
  };

  // Paginación
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProductos = productos.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(productos.length / itemsPerPage);
  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className='product-list'>
      <h1 className='title-list'>Lista de Productos</h1>
      <ul className='ul-list'>
        {currentProductos.map((producto) => (
          <li className='li-list' key={producto.id_producto}>
            <div className="product-info">
              <span className="name">{producto.nombre_producto}</span>
              <span className="description">{producto.descripcion}</span>
              <span className="price">${producto.precio}</span>
            </div>
            <div className="product-actions">
              <button className="btn-edit">Editar</button>
              <button className="btn-delete">Eliminar</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Botones de paginación */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            className={`page-button ${currentPage === index + 1 ? 'active' : ''}`}
            onClick={() => handlePageChange(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProductosPage;
