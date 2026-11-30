import {
  FaClipboardList,
  FaHouse,
  FaKitchenSet,
  FaUser,
} from "react-icons/fa6";

export const dashboardNavigationItems = [
  { nombre: "Inicio", href: "/", Icono: FaHouse },
  { nombre: "Menú del día", href: "/dashboard", Icono: FaKitchenSet },
  { nombre: "Mis pedidos", href: "/pedidos", Icono: FaClipboardList },
  { nombre: "Mi perfil", href: "/perfil", Icono: FaUser },
];

export const categoriasMenu = [
  {
    id: "principio",
    numero: "01",
    nombre: "Principio",
    descripcion: "La base de un buen almuerzo.",
    opciones: [
      { nombre: "Fríjol", descripcion: "Tradición en cada cucharada" },
      { nombre: "Lenteja", descripcion: "Un clásico de nuestra cocina" },
      { nombre: "Pasta en salsa", descripcion: "Una opción para variar" },
    ],
  },
  {
    id: "proteina",
    numero: "02",
    nombre: "Proteína",
    descripcion: "El plato fuerte de tu elección.",
    opciones: [
      { nombre: "Pollo sudado", descripcion: "El sabor de la cocina casera" },
      { nombre: "Carne sudada", descripcion: "Una preparación tradicional" },
      { nombre: "Costillas de cerdo", descripcion: "Para disfrutar cada bocado" },
    ],
  },
  {
    id: "acompanamiento",
    numero: "03",
    nombre: "Acompañamiento",
    descripcion: "El complemento de tu plato.",
    opciones: [
      { nombre: "Arroz blanco", descripcion: "El compañero de siempre" },
      { nombre: "Ensalada verde", descripcion: "Fresca para tu almuerzo" },
      { nombre: "Plátano", descripcion: "El toque que completa tu plato" },
    ],
  },
];

const MENU_DIA_STORAGE_KEY = "jc-casas:menu-del-dia";

export function cargarMenuDelDia() {
  try {
    const menuGuardado = localStorage.getItem(MENU_DIA_STORAGE_KEY);
    if (!menuGuardado) return categoriasMenu;

    const menuParseado = JSON.parse(menuGuardado);
    const esMenuValido =
      Array.isArray(menuParseado) &&
      menuParseado.every(
        (categoria) =>
          Array.isArray(categoria.opciones) &&
          categoria.opciones.every(
            (opcion) =>
              typeof opcion.nombre === "string" &&
              typeof opcion.descripcion === "string",
          ),
      );

    return esMenuValido ? menuParseado : categoriasMenu;
  } catch {
    return categoriasMenu;
  }
}

export function guardarMenuDelDia(menu) {
  try {
    localStorage.setItem(MENU_DIA_STORAGE_KEY, JSON.stringify(menu));
  } catch {
    // El menú actualizado sigue disponible en memoria durante esta sesión.
  }
}
