import { useEffect, useState } from 'react';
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

    <div className="table-container">

        <h2 className="table-title">
            Productos Registrados
        </h2>

        <table className="table-admin">

            <thead>

                <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Descripción</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                </tr>

            </thead>

            <tbody>

                {currentProductos.map((producto)=>(

                    <tr key={producto.id_producto}>

                        <td>{producto.id_producto}</td>

                        <td>{producto.nombre_producto}</td>

                        <td>{producto.descripcion}</td>

                        <td>${Number(producto.precio).toLocaleString()}</td>

                        <td>

                            <button className="btn-edit">
                                Editar
                            </button>

                            <button className="btn-delete">
                                Eliminar
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

        <div className="pagination">

            {Array.from({length:totalPages},(_,index)=>(

                <button
                    key={index}
                    className={`page-button ${
                        currentPage===index+1 ? "active":""
                    }`}
                    onClick={()=>handlePageChange(index+1)}
                >

                    {index+1}

                </button>

            ))}

        </div>

    </div>

  );
}

export default ProductosPage;
