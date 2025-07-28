import './App.css';
import './style/Productos.css';

import icon from './img/icon.png';
import Acer from './components/Acer';
import Asus from './components/Asus';
import Hp from './components/Hp';
import LoginPage from './pages/LoginPage';
import ProductosPage from './pages/ProductosPage';
import CrearVentas from './pages/CrearVentas';

import Buscador from './components/Buscador';
import Inicio from './components/Inicio';
import CrearProducPage from './pages/CrearProductPage';
import AdminDashBoard from './pages/AdminDashBoard';


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [busquedad, setBusquedad] = useState("");
  const [carrito, setCarrito] = useState([]);

  const agregarCarito = (producto) => {
    setCarrito([...carrito, producto]);
  };
  const [token, setToken] = useState(null);
  const handleLogin = (token) => {
    console.log('Token recibido:', token);
    setToken(token);  // Aquí puedes guardar el token en el estado si lo necesitas
  };

  const eliminarCarito = (index) => {
    const newElement = carrito.filter((_, i) => i !== index);
    setCarrito(newElement);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="App">
          
          <header className="encabezado">
            <Navbar />
          </header>

          <main className="contenido">
            <Routes>
               <Route path="/loginpage" element={

                  <LoginPage onLogin={handleLogin}
                    
                 />
                } />
                <Route path="/admin" element={<AdminDashBoard />} />
                <Route path="/list-product" element={

                  <ProductosPage />
                } />
                <Route path="/crear-producto" element={<CrearProducPage />} />
                <Route path="/crear-venta" element={<CrearVentas />} />






              <Route path="/" element={
                <Inicio
                  busquedad={busquedad}
                  setBusquedad={setBusquedad}
                  carrito={carrito}
                  eliminarCarito={eliminarCarito}
                  agregarCarito={agregarCarito}
                />
              } />

              <Route path="/asus" element={
                <Asus
                  agregarCarito={agregarCarito}
                  busquedad={busquedad}
                  setBusquedad={setBusquedad}
                />
              } />

              <Route path="/acer" element={
                <Acer
                  agregarCarito={agregarCarito}
                  busquedad={busquedad}
                  setBusquedad={setBusquedad}
                />
              } />

              <Route path="/hp" element={
                <Hp
                  agregarCarito={agregarCarito}
                  busquedad={busquedad}
                  setBusquedad={setBusquedad}
                />
              } />
            </Routes>
          </main>

          <div className='prueba'></div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
