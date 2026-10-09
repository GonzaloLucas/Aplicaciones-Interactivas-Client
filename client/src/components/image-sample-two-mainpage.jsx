import "./image-sample-two-mainpage.css";

export const ImageSampleTwoMainpage = ({ src, alt }) => {
  return (
    <span className="image-sample-two-mainpage">
      {src && <img src={src} alt={alt} />}
    </span>
  );
};
