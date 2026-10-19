import "./BotonAgregarCarrito.css";
import { useNavigate, useLocation } from "react-router-dom";
import { addItem } from "../../services/cartService";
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

    addItem(productId, quantity)
      .then(() => {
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
