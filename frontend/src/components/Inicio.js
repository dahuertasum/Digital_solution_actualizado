import axios from 'axios';
import { useEffect, useState } from 'react';

import Buscador from '../components/Buscador';
import Carrusel from "./Carrusel";
import Contenedor from "./Contenedor";
import Footer from "./Footer";

import '../style/Incicio.css';

function Inicio({ busquedad, setBusquedad }) {

    const [productos, setProductos] = useState([]);

    useEffect(() => {

        axios.get("http://127.0.0.1:5000/productos")

            .then(res => {

                setProductos(res.data);

            })

            .catch(err => {

                console.error("Error al obtener productos", err);

            });

    }, []);

    return (

        <>

            <section className="container top-categories">

                <Buscador
                    busquedad={busquedad}
                    setBusquedad={setBusquedad}
                />

                <h1 className="title-principal">
                    Las Mejores Oportunidades
                </h1>

                <h2 className="title-secundario">
                    Conoce nuestro Catálogo
                </h2>

                <Carrusel />

                <Contenedor />

                <Footer />

            </section>

        </>

    );

}

export default Inicio;