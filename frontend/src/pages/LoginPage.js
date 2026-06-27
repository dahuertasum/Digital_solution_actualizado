import axios from 'axios';
import { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { useNavigate } from "react-router-dom";
import '../style/Login.css';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [contraseña, setcontraseña] = useState('');
  const [error, setError] = useState('');
  const [captchaToken, setCaptchaToken] = useState(null);
  const navigate = useNavigate();

  const siteKey = "6Le_J5ErAAAAAATsTS0yaB0a9RlGuC6nqlJeDVhZ";

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaToken) {
      alert("Por favor completa el CAPTCHA.");
      return;
    }

    console.log("Email:", email);
    console.log("Contraseña:", contraseña);
    console.log("CAPTCHA:", captchaToken);

    try {
      const response = await axios.post('http://127.0.0.1:5000/login', {
        email,
        contraseña,
        captcha_token: captchaToken
      });

      const { token, tipo_usuario, nombre } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('tipo_usuario', tipo_usuario);
      localStorage.setItem('nombreUsuario', nombre);

      onLogin(token);
      navigate("/admin");

    } catch (err) {
      console.error(err);
      setError('Credenciales inválidas o error en el captcha');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Iniciar Sesión</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Contraseña:</label>
            <input
              type="password"
              value={contraseña}
              onChange={(e) => setcontraseña(e.target.value)}
              required
            />
          </div>
          <div className="captcha">
            <ReCAPTCHA
              sitekey={siteKey}
              onChange={handleCaptchaChange}
            />
          </div>
          <button type="submit" className="login-button">Ingresar</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
