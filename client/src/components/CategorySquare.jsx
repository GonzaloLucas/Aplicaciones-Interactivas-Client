import "./CategorySquare.css";
import { ImageSampleOneMainpage } from "./image-sample-one-mainpage";
import { useNavigate } from "react-router-dom"


export const CategorySquare = ({ nombre, imagen, categoryId }) => {

  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/search', { state: { categoryId } })
  }

  return (
    <button onClick={handleClick} className="square-sample-one-mainpage" type="button">
      <ImageSampleOneMainpage src={imagen} alt={nombre} />
      <span className="square-sample-one-mainpage-nombre">{nombre}</span>
    </button>
  );
};
