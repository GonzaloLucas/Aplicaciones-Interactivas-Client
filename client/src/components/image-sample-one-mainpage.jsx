import "./image-sample-one-mainpage.css";

export const ImageSampleOneMainpage = ({ src, alt }) => {
  return (
    <span className="image-sample-one-mainpage">
      {src && <img src={src} alt={alt} />}
    </span>
  );
};
