import "./BotonAgregarCarrito.css";
import { useNavigate, useLocation } from "react-router-dom";
import { URL_CART_ITEMS } from "../../utils/endpoints";
import { TOKEN_KEY } from "../../config/constants";

export default function BotonAgregarCarrito({ productId, quantity, stock }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      navigate("/login", { state: { from: location } });
      return;
    }

    fetch(URL_CART_ITEMS, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        productId,
        quantity,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `No se pudo agregar el producto (${response.status})`,
          );
        }
        console.log("Producto agregado al carrito");
        navigate("/cart");
      })

      .catch((error) => {
        console.error("Error al agregar el producto al carrito:", error);
      });
  };

  return (
    <button
      className="product-detail-add-to-cart"
      type="button"
      onClick={handleClick}
      disabled={quantity <= 0 || stock <= 0}
    >
      <span aria-hidden="true">🛒</span>
      Agregar al carrito
    </button>
  );
}
