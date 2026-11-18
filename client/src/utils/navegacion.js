import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Ids de las secciones de la vista principal. Los usan los explorers (id="...")
// y los botones del navbar, así nunca se desincronizan.
export const ID_SECCION_CATEGORIAS = "category-explorer";
export const ID_SECCION_PRODUCTOS = "product-explorer";

const RUTA_PRINCIPAL = "/";

const desplazarASeccion = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Botón del logo: si ya estás en la vista principal sube hasta arriba;
// si estás en otra vista, te lleva a la principal.
export const useIrAlInicio = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return () => {
    if (pathname === RUTA_PRINCIPAL) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(RUTA_PRINCIPAL);
      window.scrollTo(0, 0);
    }
  };
};

// Botones "Categorías" y "Productos" del navbar:
//   irASeccion(ID_SECCION_CATEGORIAS)
// - En la vista principal: baja hasta la sección.
// - En otra vista: navega a la principal y deja anotado a dónde desplazarse.
export const useIrASeccion = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (id) => {
    if (pathname === RUTA_PRINCIPAL) {
      desplazarASeccion(id);
    } else {
      navigate(RUTA_PRINCIPAL, { state: { scrollTo: id } });
    }
  };
};

// Se usa UNA vez, dentro de la vista principal: si se llegó desde otra vista con un
// destino anotado, se desplaza hasta ahí y borra la anotación (para que al recargar
// la página no vuelva a desplazarse).
export const useScrollPendiente = () => {
  const { state, pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const id = state?.scrollTo;
    if (!id) return;

    // Pequeña espera para que la vista termine de dibujarse antes de medir posiciones.
    const timer = setTimeout(() => {
      desplazarASeccion(id);
      navigate(pathname, { replace: true, state: null });
    }, 150);

    return () => clearTimeout(timer);
  }, [state, pathname, navigate]);
};

// Lleva el scroll al inicio automáticamente cada vez que cambia la ruta.
export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};
