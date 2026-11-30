# Instrucciones para agentes

## Proyecto

Este repositorio contiene el frontend de JC Casas Restaurante. Está construido
con React 19, Vite, JavaScript con JSX, React Router y CSS. La aplicación es una
SPA; `src/main.jsx` monta React dentro de `BrowserRouter`.

## Estructura

- `src/pages/`: páginas agrupadas por pantalla, con sus estilos asociados.
- `src/components/`: componentes reutilizables, organizados por componente y con
  sus estilos asociados.
- `src/routes/`: configuración de rutas, transiciones y skeletons de carga.
- `src/services/`: acceso a API y servicios de dominio.
- `src/hooks/` y `src/context/`: hooks y estado compartido de React.
- `src/utils/`: funciones auxiliares reutilizables.
- `src/styles/`: estilos globales y variables visuales.
- `src/assets/` y `public/`: recursos gráficos, video y archivos públicos.

## Convenciones

- Declara y organiza las rutas de la aplicación en `src/routes/AppRoutes.jsx`.
- Mantén cada página y componente en su carpeta dentro de `src/pages/` o
  `src/components/`; coloca junto a ellos sus estilos específicos.
- Usa `src/styles/variables.css` para los tokens visuales compartidos y
  `src/styles/global.css` para las reglas base de toda la aplicación.
- Conserva la navegación como SPA con React Router. El servidor de despliegue
  debe servir `index.html` para las rutas de la aplicación.
- Sigue el formato y el estilo de código de los archivos cercanos. ESLint está
  configurado para JavaScript, JSX y reglas de hooks de React.

## Comandos

- `npm run dev`: inicia el servidor de desarrollo de Vite.
- `npm run lint`: revisa el código con ESLint.
- `npm run build`: genera la compilación de producción en `dist/`.
- `npm run preview`: sirve localmente la compilación generada.
