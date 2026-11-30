import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Boton from "../../components/button/Button";
import Modal from "../../components/modal/Modal";
import SideBar from "../../components/sidebar/SideBar";
import imagenRestaurante from "../../assets/img/login_img.jpeg";
import MenuCategoryCard from "./components/MenuCategoryCard";
import {
  cargarMenuDelDia,
  dashboardNavigationItems,
  guardarMenuDelDia,
} from "./dashboardData";
import "./dashboard.css";

function Dashboard({ role: roleProp }) {
  const location = useLocation();
  const navigate = useNavigate();
  const role = roleProp ?? location.state?.role ?? "cliente";
  const [menu, setMenu] = useState(cargarMenuDelDia);
  const [menuBorrador, setMenuBorrador] = useState(null);
  const [opcionesNuevas, setOpcionesNuevas] = useState({});
  const [erroresNuevas, setErroresNuevas] = useState({});
  const esAdmin = role === "admin" || role === "administrador";

  function abrirEditorMenu() {
    setOpcionesNuevas({});
    setErroresNuevas({});
    setMenuBorrador(
      menu.map((categoria) => ({
        ...categoria,
        opciones: categoria.opciones.map((opcion) => ({ ...opcion })),
      })),
    );
  }

  function actualizarOpcion(categoriaId, indiceOpcion, campo, valor) {
    setMenuBorrador((borrador) =>
      borrador.map((categoria) =>
        categoria.id === categoriaId
          ? {
              ...categoria,
              opciones: categoria.opciones.map((opcion, indice) =>
                indice === indiceOpcion
                  ? { ...opcion, [campo]: valor }
                  : opcion,
              ),
            }
          : categoria,
      ),
    );
  }

  function actualizarNuevaOpcion(categoriaId, campo, valor) {
    setOpcionesNuevas((actuales) => ({
      ...actuales,
      [categoriaId]: { ...actuales[categoriaId], [campo]: valor },
    }));
    setErroresNuevas((actuales) => ({ ...actuales, [categoriaId]: "" }));
  }

  function agregarOpcion(categoriaId) {
    const nuevaOpcion = opcionesNuevas[categoriaId] ?? {};
    const nombre = nuevaOpcion.nombre?.trim();
    const descripcion = nuevaOpcion.descripcion?.trim();

    if (!nombre || !descripcion) {
      setErroresNuevas((actuales) => ({
        ...actuales,
        [categoriaId]: "Escribe el nombre y la descripción para agregar la opción.",
      }));
      return;
    }

    setMenuBorrador((borrador) =>
      borrador.map((categoria) =>
        categoria.id === categoriaId
          ? {
              ...categoria,
              opciones: [
                ...categoria.opciones,
                {
                  id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${nombre}`,
                  nombre,
                  descripcion,
                },
              ],
            }
          : categoria,
      ),
    );
    setOpcionesNuevas((actuales) => ({ ...actuales, [categoriaId]: {} }));
    setErroresNuevas((actuales) => ({ ...actuales, [categoriaId]: "" }));
  }

  function eliminarOpcion(categoriaId, indiceOpcion) {
    setMenuBorrador((borrador) =>
      borrador.map((categoria) =>
        categoria.id === categoriaId
          ? {
              ...categoria,
              opciones: categoria.opciones.filter(
                (_, indice) => indice !== indiceOpcion,
              ),
            }
          : categoria,
      ),
    );
  }

  function guardarCambiosMenu(event) {
    event.preventDefault();
    const menuActualizado = menuBorrador.map((categoria) => ({
      ...categoria,
      opciones: categoria.opciones.map((opcion) => ({
        ...opcion,
        nombre: opcion.nombre.trim(),
        descripcion: opcion.descripcion.trim(),
      })),
    }));
    setMenu(menuActualizado);
    guardarMenuDelDia(menuActualizado);
    cerrarEditorMenu();
  }

  function cerrarEditorMenu() {
    setMenuBorrador(null);
    setOpcionesNuevas({});
    setErroresNuevas({});
  }

  return (
    <div className="dashboard">
      <SideBar
        role={role}
        activeItem="Menú del día"
        navigationItems={dashboardNavigationItems}
        onLogout={() => navigate("/login")}
      />

      <main className="dashboard__contenido" id="inicio">
        <header className="dashboard__cabecera">
          <div>
            <nav className="dashboard__migas" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Menú del día</span>
            </nav>
            <h1>Menú del día</h1>
            <p>Conoce las opciones disponibles para el almuerzo de hoy.</p>
          </div>
          {esAdmin && (
            <Boton
              className="dashboard__editar-menu"
              text="Administrar menú"
              onClick={abrirEditorMenu}
            />
          )}
        </header>

        <section className="dashboard__hero" aria-labelledby="dashboard-hero-titulo">
          <div className="dashboard__hero-texto">
            <p className="dashboard__etiqueta">Cocina casera · JC Casas</p>
            <h2 id="dashboard-hero-titulo">Tu almuerzo, a tu gusto</h2>
            <p>
              Un principio, una proteína y un acompañamiento.
              <br className="dashboard__salto-desktop" />
              Los sabores de siempre, preparados con dedicación.
            </p>
            <div className="dashboard__pildoras" aria-label="Categorías del menú">
              {menu.map((categoria) => (
                <span key={categoria.id}>
                  {categoria.numero} {categoria.nombre}
                </span>
              ))}
            </div>
          </div>
          <div className="dashboard__hero-imagen">
            <img src={imagenRestaurante} alt="Mesas del restaurante JC Casas" />
          </div>
        </section>

        <section
          className="dashboard__menu"
          id="menu-del-dia"
          aria-labelledby="dashboard-menu-titulo"
        >
          <div className="dashboard__menu-cabecera">
            <h2 id="dashboard-menu-titulo">Opciones de hoy</h2>
            <span>
              {menu.reduce((total, categoria) => total + categoria.opciones.length, 0)} opciones
              · {menu.length} categorías
            </span>
          </div>

          <div className="dashboard__categorias">
            {menu.map((categoria) => (
              <MenuCategoryCard
                key={categoria.id}
                number={categoria.numero}
                title={categoria.nombre}
                description={categoria.descripcion}
                options={categoria.opciones}
              />
            ))}
          </div>
        </section>

        <footer className="dashboard__resumen">
          <strong>Hecho en casa, pensado para ti.</strong>
          <span>Consulta las opciones disponibles para el menú de hoy.</span>
        </footer>
      </main>

      {esAdmin && (
        <Modal
          isOpen={Boolean(menuBorrador)}
          onClose={cerrarEditorMenu}
          title="Administrar menú del día"
        >
          {menuBorrador && (
            <form className="dashboard__editor" onSubmit={guardarCambiosMenu}>
              <p>Agrega, edita o elimina las opciones del menú de hoy.</p>
              {menuBorrador.map((categoria) => (
                <fieldset className="dashboard__editor-categoria" key={categoria.id}>
                  <legend>{categoria.nombre}</legend>
                  {categoria.opciones.map((opcion, indice) => (
                    <div
                      className="dashboard__editor-opcion"
                      key={opcion.id ?? `${categoria.id}-${indice}`}
                    >
                      <label>
                        <span>Nombre</span>
                        <input
                          aria-label={`Nombre de opción ${indice + 1} en ${categoria.nombre}`}
                          value={opcion.nombre}
                          onChange={(event) =>
                            actualizarOpcion(categoria.id, indice, "nombre", event.target.value)
                          }
                          required
                        />
                      </label>
                      <label>
                        <span>Descripción</span>
                        <input
                          aria-label={`Descripción de ${opcion.nombre}`}
                          value={opcion.descripcion}
                          onChange={(event) =>
                            actualizarOpcion(categoria.id, indice, "descripcion", event.target.value)
                          }
                          required
                        />
                      </label>
                      <button
                        className="dashboard__eliminar-opcion"
                        type="button"
                        aria-label={`Eliminar ${opcion.nombre}`}
                        onClick={() => eliminarOpcion(categoria.id, indice)}
                      >
                        Eliminar
                      </button>
                    </div>
                  ))}
                  <div className="dashboard__editor-opcion dashboard__editor-opcion--nueva">
                    <label>
                      <span>Nueva opción</span>
                      <input
                        value={opcionesNuevas[categoria.id]?.nombre ?? ""}
                        onChange={(event) =>
                          actualizarNuevaOpcion(categoria.id, "nombre", event.target.value)
                        }
                        placeholder="Nombre del plato"
                      />
                    </label>
                    <label>
                      <span>Descripción</span>
                      <input
                        value={opcionesNuevas[categoria.id]?.descripcion ?? ""}
                        onChange={(event) =>
                          actualizarNuevaOpcion(categoria.id, "descripcion", event.target.value)
                        }
                        placeholder="Descripción breve"
                      />
                    </label>
                    <Boton
                      className="dashboard__agregar-opcion"
                      text="Agregar opción"
                      type="button"
                      onClick={() => agregarOpcion(categoria.id)}
                    />
                    {erroresNuevas[categoria.id] && (
                      <small className="dashboard__error-opcion" role="alert">
                        {erroresNuevas[categoria.id]}
                      </small>
                    )}
                  </div>
                </fieldset>
              ))}
              <div className="dashboard__editor-acciones">
                <button
                  className="dashboard__cancelar-menu"
                  type="button"
                  onClick={cerrarEditorMenu}
                >
                  Cancelar
                </button>
                <Boton
                  className="dashboard__guardar-menu"
                  text="Guardar cambios"
                  type="submit"
                />
              </div>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}

export default Dashboard;
