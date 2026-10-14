import "./CategorySquare.css";
import { ImageSampleOneMainpage } from "./image-sample-one-mainpage";
export const CategorySquare = ({ nombre, imagen }) => {
  return (
    <button className="square-sample-one-mainpage" type="button">
      <ImageSampleOneMainpage src={imagen} alt={nombre} />
      <span className="square-sample-one-mainpage-nombre">{nombre}</span>
    </button>
  );
};
