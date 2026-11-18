import "./CategoryForm.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Leaf, X } from "lucide-react";
import { toast } from "sonner";
import Input from "../../../common/Input/Input";
import Textarea from "../../../common/Textarea/Textarea";
import Button from "../../../common/Button/Button";
import FormField from "../../../common/FormField/FormField";
import {
  createCategory,
  updateCategory,
} from "../../../../redux/categoriesSlice";
import { base64ToImageSrc } from "../../../../utils/imagen";

const MAX_IMAGE_BYTES = 50 * 1024 * 1024; // 50 MB

function validateCategory(form) {
  const fieldErrors = {};
  if (!form.name.trim()) fieldErrors.name = "Completá el nombre.";
  if (!form.description.trim())
    fieldErrors.description = "Completá la descripción.";
  return fieldErrors;
}

export default function CategoryForm({
  category,
  onSaved,
  onCancel,
  isSaving,
  onSavingChange,
}) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: category?.name || "",
    description: category?.description || "",
    imageBase64: category?.imageBase64 || "",
  });
  const [errors, setErrors] = useState({});
  const [isReadingImage, setIsReadingImage] = useState(false);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors((current) => ({ ...current, [event.target.name]: "" }));
  }

  function changeImage(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("El archivo tiene que ser una imagen.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("La imagen no puede pesar más de 50 MB.");
      return;
    }
    const reader = new FileReader();
    setIsReadingImage(true);
    reader.onload = () => {
      // readAsDataURL devuelve "data:image/png;base64,XXXX": guardamos solo XXXX
      setForm((current) => ({
        ...current,
        imageBase64: reader.result.split(",")[1],
      }));
    };
    reader.onerror = () => toast.error("No se pudo leer la imagen.");
    reader.onloadend = () => setIsReadingImage(false);
    reader.readAsDataURL(file);
  }

  function save(event) {
    event.preventDefault();
    if (isSaving || isReadingImage) return;
    const fieldErrors = validateCategory(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;
    onSavingChange(true);

    // "" en imageBase64 le indica al backend que quite la imagen.
    const fields = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
    };

    const request = category
      ? dispatch(updateCategory({ id: category.id, ...fields }))
      : dispatch(createCategory(fields));

    request
      .unwrap()
      .then(() => {
        onSaved(
          category
            ? "Categoría guardada correctamente."
            : "Categoría creada correctamente."
        );
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        onSavingChange(false);
      });
  }

  return (
    <section className="category-form">
      <h2>{category ? "Editar categoría" : "Nueva categoría"}</h2>
      <form onSubmit={save} noValidate>
        <FormField label="Nombre" error={errors.name}>
          <Input name="name" value={form.name} onChange={change} required />
        </FormField>
        <FormField label="Descripción" error={errors.description}>
          <Textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={change}
            required
          />
        </FormField>
        <FormField label="Imagen (opcional)">
          <span className="category-form__upload-box">
            <Leaf size={25} />
            <span>
              {isReadingImage
                ? "Cargando imagen…"
                : form.imageBase64
                ? "Elegí otra imagen para reemplazarla"
                : "Elegí una imagen de la categoría"}
            </span>
            <small>Una imagen · Hasta 50 MB</small>
            <input
              type="file"
              accept="image/*"
              disabled={isSaving || isReadingImage}
              onChange={changeImage}
            />
          </span>
        </FormField>
        {form.imageBase64 && (
          <div className="category-form__thumbnail">
            <img
              src={base64ToImageSrc(form.imageBase64)}
              alt="Vista previa de la categoría"
            />
            <Button
              type="button"
              variant="ghost-danger"
              className="category-form__remove-image"
              disabled={isSaving || isReadingImage}
              onClick={() =>
                setForm((current) => ({ ...current, imageBase64: "" }))
              }
            >
              <X size={16} />
            </Button>
          </div>
        )}
        <div className="category-form__actions">
          <Button
            type="button"
            variant="secondary"
            disabled={isSaving}
            onClick={onCancel}
          >
            Cancelar
          </Button>
          <Button
            variant="primary"
            disabled={isSaving || isReadingImage}
            type="submit"
          >
            {isSaving
              ? "Guardando…"
              : category
              ? "Guardar categoría"
              : "Crear categoría"}
          </Button>
        </div>
      </form>
    </section>
  );
}
