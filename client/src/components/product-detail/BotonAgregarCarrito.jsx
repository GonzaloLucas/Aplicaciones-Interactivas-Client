import "./BotonAgregarCarrito.css";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { addItem } from "../../services/cartService";

export default function BotonAgregarCarrito({ productId, quantity, stock }) {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (!user) {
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
