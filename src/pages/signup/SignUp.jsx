import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FaArrowLeft, FaEnvelope, FaPhone, FaUser } from "react-icons/fa6";
import Boton from "../../components/button/Button";
import Modal from "../../components/modal/Modal";
import logo from "../../assets/img/logo.png";
import "./signup.css";

function SignUp() {
  const navigate = useNavigate();
  const [aceptoTerminos, setAceptoTerminos] = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [mostrarContrasena, setMostrarContrasena] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className="registro">
      <section className="registro__panel" aria-labelledby="registro-titulo">
        <div className="registro__contenido">
          <form className="registro__formulario" onSubmit={handleSubmit}>
            <Link to="/" className="registro__logo-enlace" aria-label="Volver al inicio">
              <img className="registro__logo" src={logo} alt="JC Casas" />
            </Link>
            <h1 className="registro__titulo" id="registro-titulo">
              Crear cuenta
            </h1>
            <p className="registro__intro">Regístrate para hacer tu pedido</p>

            <label className="registro__campo" htmlFor="registro-nombre">
              <span>Nombre</span>
              <span className="registro__entrada">
                <FaUser aria-hidden="true" />
                <input
                  id="registro-nombre"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Tu nombre"
                  required
                />
              </span>
            </label>

            <label className="registro__campo" htmlFor="registro-correo">
              <span>Correo</span>
              <span className="registro__entrada">
                <FaEnvelope aria-hidden="true" />
                <input
                  id="registro-correo"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="micorreo@ejemplo.com"
                  required
                />
              </span>
            </label>

            <label className="registro__campo" htmlFor="registro-telefono">
              <span>Teléfono</span>
              <span className="registro__entrada">
                <FaPhone aria-hidden="true" />
                <input
                  id="registro-telefono"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Tu número de teléfono"
                  required
                />
              </span>
            </label>

            <label className="registro__campo" htmlFor="registro-contrasena">
              <span>Contraseña</span>
              <span className="registro__entrada registro__entrada--contrasena">
                <input
                  id="registro-contrasena"
                  name="password"
                  type={mostrarContrasena ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Crea una contraseña"
                  required
                />
                <button
                  className="registro__alternar-contrasena"
                  type="button"
                  aria-label={mostrarContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
                  aria-pressed={mostrarContrasena}
                  onClick={() => setMostrarContrasena((visible) => !visible)}
                >
                  {mostrarContrasena ? (
                    <FaEyeSlash aria-hidden="true" />
                  ) : (
                    <FaEye aria-hidden="true" />
                  )}
                </button>
              </span>
            </label>

            <label className="registro__aceptacion">
              <input
                type="checkbox"
                checked={aceptoTerminos}
                onChange={(event) => setAceptoTerminos(event.target.checked)}
                required
              />
              <span>Acepto los términos y condiciones de uso</span>
            </label>

            <a
              className="registro__terminos-enlace"
              href="#terminos"
              onClick={(event) => {
                event.preventDefault();
                setModalAbierto(true);
              }}
            >
              Ver términos y condiciones de uso
            </a>

            <Boton
              className="registro__enviar"
              text="Registrarme"
              type="submit"
              disabled={!aceptoTerminos}
            />

            <p className="registro__login">
              ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
            <Link className="registro__inicio" to="/">
              Volver al inicio
            </Link>
          </form>
        </div>
      </section>

      <aside className="registro__imagen">
        <div className="registro__mensaje">
          <p className="registro__sobrelinea">JC Casas · Restaurante</p>
          <h2>Una buena mesa te espera</h2>
          <p>Crea tu cuenta y disfruta tu próximo pedido.</p>
          <Boton
            className="registro__volver"
            text={
              <>
                <FaArrowLeft aria-hidden="true" />
                <span>Volver al inicio</span>
              </>
            }
            type="button"
            onClick={() => navigate("/")}
          />
        </div>
      </aside>

      <Modal
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        title="Términos y condiciones de uso"
      />
    </main>
  );
}

export default SignUp;
