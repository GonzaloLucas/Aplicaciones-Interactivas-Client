import "./AuthLayout.css";
import clsx from "clsx";
import { Link, NavLink } from "react-router-dom";
import { Leaf } from "lucide-react";
import bambooMark from "../../../assets/bamboo-mark.svg";

export default function AuthLayout({ title, description, children, footer }) {
  return (
    <main className="auth-layout">
      <div className="auth-layout__container">
        <section className="auth-layout__card">
          <aside className="auth-layout__story">
            <span className="auth-layout__tag">
              <span />
              BAMBÚ MARKET · TIENDA ONLINE
            </span>
            <h2>Productos de bambú para tu día a día.</h2>
            <p>
              Descubrí nuestro catálogo y encontrá productos para acompañar tus
              espacios y tu rutina.
            </p>
            <div className="auth-layout__highlight">
              <strong>
                <Leaf size={16} />
                Todo en una misma cuenta
              </strong>
              <p>
                Registrate o iniciá sesión para comprar y consultar tus pedidos.
              </p>
            </div>
          </aside>
          <div className="auth-layout__content">
            <Link className="auth-layout__brand" to="/">
              <img src={bambooMark} alt="" />
              Bambú <span>Market</span>
            </Link>
            <nav className="auth-layout__tabs">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  clsx("auth-layout__tab", {
                    "auth-layout__tab--active": isActive,
                  })
                }
              >
                Iniciar Sesión
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  clsx("auth-layout__tab", {
                    "auth-layout__tab--active": isActive,
                  })
                }
              >
                Crear Cuenta
              </NavLink>
            </nav>
            <h1>{title}</h1>
            <p className="auth-layout__description">{description}</p>
            {children}
            <div className="auth-layout__footer">{footer}</div>
          </div>
        </section>
      </div>
    </main>
  );
}
