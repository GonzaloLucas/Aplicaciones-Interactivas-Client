import { ImageSampleOneMainpage } from "./image-sample-one-mainpage";
import "./square-sample-one-mainpage.css";

export const SquareSampleOneMainpage = ({ nombre, imagen }) => {
  return (
    <button className="square-sample-one-mainpage" type="button">
      <ImageSampleOneMainpage src={imagen} alt={nombre} />
      <span className="square-sample-one-mainpage-nombre">{nombre}</span>
    </button>
  );
};
