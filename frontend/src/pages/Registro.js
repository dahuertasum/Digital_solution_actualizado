import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/Registro.css";

function Registro() {

    const navigate = useNavigate();

    const [datos, setDatos] = useState({
        nombre: "",
        email: "",
        contraseña: ""
      
    });

    const cambiarValor = (e) => {
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        });
    };

    const registrar = async (e) => {

        e.preventDefault();

        try {

            const respuesta = await fetch("http://localhost:5000/usuarios", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(datos)

            });

            const data = await respuesta.json();

            if (respuesta.ok) {

                alert(data.mensaje);

                navigate("/loginpage");

            } else {

                alert(data.error);

            }

        } catch (error) {

            console.log(error);
            alert("Error al registrar el usuario");

        }

    };

    return (

        <div className="registro-container">

            <div className="registro-card">

                <h1>Crear Cuenta</h1>

                <form onSubmit={registrar}>

                    <input
                        type="text"
                        name="nombre"
                        placeholder="Nombre"
                        onChange={cambiarValor}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Correo electrónico"
                        onChange={cambiarValor}
                        required
                    />

                    <input
                        type="password"
                        name="contraseña"
                        placeholder="Contraseña"
                        onChange={cambiarValor}
                        required
                    />

                    <button
                        type="submit"
                        className="btn-registro"
                    >
                        Registrarme
                    </button>

                </form>

                <div className="login-link">

                    ¿Ya tienes una cuenta?{" "}
                    <Link to="/loginpage">

                        Inicia sesión

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Registro;