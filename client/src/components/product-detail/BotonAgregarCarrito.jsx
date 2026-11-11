import "./BotonAgregarCarrito.css";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { TOKEN_KEY } from "../../config/constants";
import {useDispatch} from 'react-redux';
import {addItem} from '../../redux/cartSlice';

export default function BotonAgregarCarrito({ productId, quantity, stock }) {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleClick = () => {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    dispatch(addItem({ productId, quantity }));
    navigate("/cart");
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
