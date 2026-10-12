import ImagenChica from "./ImagenChica";

export default function ListaImagenesChicas({ imagenes, onClick }) {
  return (
    <>
      {imagenes.map((imagen) => (
        <ImagenChica
          file={imagen.file}
          onClick={onClick}
          key={imagen.id}
        />
      ))}
    </>
  );
}
