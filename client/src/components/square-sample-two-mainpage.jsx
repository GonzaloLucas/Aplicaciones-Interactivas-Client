import { ImageSampleTwoMainpage } from "./image-sample-two-mainpage";
import "./square-sample-two-mainpage.css";

export const SquareSampleTwoMainpage = ({ nombre, precio, imagen }) => {
  const precioFormateado = precio.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
  });

  return (
    <button className="square-sample-two-mainpage" type="button">
      <ImageSampleTwoMainpage src={imagen} alt={nombre} />
      <span className="square-sample-two-mainpage-nombre">{nombre}</span>
      <span className="square-sample-two-mainpage-precio">{precioFormateado}</span>
    </button>
  );
};