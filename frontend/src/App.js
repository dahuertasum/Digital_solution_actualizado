import './App.css';
import './style/Productos.css';

import Acer from './components/Acer';
import Asus from './components/Asus';
import Carrito from "./components/Carrito";
import Hp from './components/Hp';
import Inicio from './components/Inicio';
import Ofertas from './components/Ofertas';
import Producto from './components/Productos';
import AdminDashBoard from './pages/AdminDashBoard';
import CrearProducPage from './pages/CrearProductPage';
import CrearVentas from './pages/CrearVentas';
import LoginPage from './pages/LoginPage';
import ProductosPage from './pages/ProductosPage';
import Registro from "./pages/Registro";

import { imagenesAcer, productosAcer } from "./components/Acer";
import { imagenesAsus, productosAsus } from "./components/Asus";
import { imagenesHp, productosHp } from "./components/Hp";

import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import Navbar from './components/Navbar';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

function App() {

  const [busquedad, setBusquedad] = useState("");

  
  

  const [token, setToken] = useState(null);

  const handleLogin = (token) => {
    console.log("Token recibido:", token);
    setToken(token);
  };

  const todosLosProductos = [
    ...productosAsus,
    ...productosAcer,
    ...productosHp
  ];

  const imagenes = {
    ...imagenesAsus,
    ...imagenesAcer,
    ...imagenesHp
  };

  const productosFiltradoss = todosLosProductos.filter(producto =>
    producto.nombre.toLowerCase().includes(busquedad.toLowerCase())
  );

  return (
    <AuthProvider>

      <CartProvider>

        <Router>

          <div className="App">

            <header className="encabezado">
              <Navbar />
            </header>

            <main className="contenido">

              <Routes>

                <Route
                  path="/"
                  element={
                    <Inicio
                      busquedad={busquedad}
                      setBusquedad={setBusquedad}
                      
                    />
                  }
                />

                <Route
                  path="/Inicio"
                  element={
                    <Inicio
                      busquedad={busquedad}
                      setBusquedad={setBusquedad}
                      
                    />
                  }
                />

                <Route
                  path="/loginpage"
                  element={<LoginPage onLogin={handleLogin} />}
                />
                <Route path="/registro" element={<Registro />} />

                <Route path="/admin" element={<AdminDashBoard />} />

                <Route path="/list-product" element={<ProductosPage />} />

                <Route path="/crear-producto" element={<CrearProducPage />} />

                <Route path="/crear-venta" element={<CrearVentas />} />

                <Route
                  path="/asus"
                  element={
                    <Asus
                     
                      busquedad={busquedad}
                      setBusquedad={setBusquedad}
                    />
                  }
                />

                <Route
                  path="/acer"
                  element={
                    <Acer
                      
                      busquedad={busquedad}
                      setBusquedad={setBusquedad}
                    />
                  }
                />

                <Route
                  path="/hp"
                  element={
                    <Hp
                      
                      busquedad={busquedad}
                      setBusquedad={setBusquedad}
                    />
                  }
                />

                <Route
                  path="/ofertas"
                  element={
                    <Ofertas
                      
                      busquedad={busquedad}
                      setBusquedad={setBusquedad}
                    />
                  }
                />

                <Route
                  path="/Productos"
                  element={
                    <Producto
                      lista={productosFiltradoss}
                      
                      imagenes={imagenes}
                    />
                  }
                />

                {/* NUEVA RUTA */}
                <Route
                  path="/carrito"
                  element={<Carrito />}
                />

              </Routes>

            </main>

          </div>

        </Router>

      </CartProvider>

    </AuthProvider>
  );
}

export default App;