import "./ProductForm.css";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Leaf, Save, X } from "lucide-react";
import Input from "../../../common/Input/Input";
import Textarea from "../../../common/Textarea/Textarea";
import Button from "../../../common/Button/Button";
import FormField from "../../../common/FormField/FormField";
import Select from "../../../common/Select/Select";
import { MAX_UPLOAD_BYTES } from "../../../../config/constants";
import { money } from "../../../../utils/formatters";
import {
  saveProduct,
  applyDiscount,
  deleteProductImage,
} from "../../../../services/productsService";

async function validateProductFiles(files) {
  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
  const totalSize = files.reduce((total, file) => total + file.size, 0);
  if (totalSize > MAX_UPLOAD_BYTES)
    return "El total de imágenes debe ser menor a 50 MB.";

  for (const file of files) {
    if (!allowedTypes.includes(file.type))
      return `${file.name}: elegí una imagen PNG, JPG o WEBP.`;
    if (file.size === 0) return `${file.name}: el archivo está vacío.`;

    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (!image.naturalWidth || !image.naturalHeight)
        return `${file.name}: la imagen no es válida.`;
    } catch {
      return `${file.name}: no se pudo leer la imagen. Puede estar dañada.`;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return "";
}

function ImagePreview({ file }) {
  const imageRef = useRef(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    imageRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return <img ref={imageRef} alt={file.name} />;
}

function validateProduct(form) {
  const fieldErrors = {};
  if (!form.name.trim()) fieldErrors.name = "Completá el nombre.";
  if (!form.description.trim())
    fieldErrors.description = "Completá la descripción.";
  if (form.name.trim().length > 150)
    fieldErrors.name = "El nombre no puede superar los 150 caracteres.";
  if (!form.categoryId) fieldErrors.categoryId = "Seleccioná una categoría.";
  if (!Number.isFinite(Number(form.price)) || Number(form.price) < 0.01)
    fieldErrors.price = "Ingresá un precio de al menos $0.01.";
  if (
    form.stock === "" ||
    !Number.isInteger(Number(form.stock)) ||
    Number(form.stock) < 0
  )
    fieldErrors.stock = "Ingresá un stock entero mayor o igual a cero.";
  if (
    !Number.isFinite(Number(form.discount)) ||
    Number(form.discount) < 0 ||
    Number(form.discount) > 100
  )
    fieldErrors.discount = "El descuento debe estar entre 0 y 100.";
  return fieldErrors;
}

export default function ProductForm({
  product,
  categories,
  onSaved,
  onCancel,
  isSaving,
  onSavingChange,
}) {
  const [form, setForm] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price: product?.price ?? "",
    stock: product?.stock ?? "",
    categoryId: product?.category?.id || "",
    discount: product?.discountPercentage || 0,
  });
  const [files, setFiles] = useState([]);
  const [existingImages, setExistingImages] = useState(product?.images || []);
  const [isValidatingFiles, setIsValidatingFiles] = useState(false);
  const [errors, setErrors] = useState({});

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors((current) => ({ ...current, [event.target.name]: "" }));
  }

  async function chooseFiles(event) {
    const chosen = Array.from(event.target.files);
    event.target.value = "";
    if (!chosen.length) return;
    const nextFiles = [...files, ...chosen];
    setIsValidatingFiles(true);
    try {
      const fileError = await validateProductFiles(nextFiles);
      setErrors((current) => ({ ...current, files: fileError }));
      if (!fileError) setFiles(nextFiles);
    } finally {
      setIsValidatingFiles(false);
    }
  }

  function removeFile(index) {
    setFiles((current) =>
      current.filter((_, fileIndex) => fileIndex !== index),
    );
    setErrors((current) => ({ ...current, files: "" }));
  }

  async function save(event) {
    event.preventDefault();
    if (isSaving || isValidatingFiles) return;
    const fieldErrors = validateProduct(form);
    if (errors.files) fieldErrors.files = errors.files;
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;
    onSavingChange(true);
    let saved;
    try {
      saved = await saveProduct(
        product?.id,
        {
          ...form,
          name: form.name.trim(),
          description: form.description.trim(),
        },
        files,
      );
      for (const image of product?.images || []) {
        if (!existingImages.some((current) => current.id === image.id)) {
          await deleteProductImage(product.id, image.id);
        }
      }
      if (Number(form.discount) !== Number(product?.discountPercentage || 0)) {
        await applyDiscount(saved.id, form.discount);
      }
      onSaved("Producto guardado correctamente.");
    } catch (err) {
      if (saved) {
        onSaved(
          `El producto se guardó, pero no se pudieron completar todos los cambios: ${err.message}`,
          "warning",
        );
      } else {
        toast.error(err.message);
      }
    } finally {
      onSavingChange(false);
    }
  }

  const finalPrice = Number(form.price) * (1 - Number(form.discount) / 100);

  return (
    <section className="product-form">
      <div className="product-form__heading">
        <h2>{product ? "Editar producto" : "Nuevo producto"}</h2>
      </div>
      <form onSubmit={save} noValidate>
        <FormField label="Nombre del producto" error={errors.name}>
          <Input
            name="name"
            required
            maxLength={150}
            value={form.name}
            onChange={change}
            placeholder="Ej. Set de utensilios de bambú"
          />
        </FormField>
        <FormField label="Categoría" error={errors.categoryId}>
          <Select
            name="categoryId"
            required
            value={form.categoryId}
            onChange={change}
          >
            <option value="">Seleccionar</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </FormField>
        <div className="product-form__price-box">
          <div className="product-form__price-fields">
            <FormField label="Precio reg. ($)" error={errors.price}>
              <Input
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={form.price}
                onChange={change}
              />
            </FormField>
            <FormField label="Descuento (%)" error={errors.discount}>
              <Input
                name="discount"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={form.discount}
                onChange={change}
              />
            </FormField>
            <FormField label="Precio final">
              <output>{money(finalPrice)}</output>
            </FormField>
          </div>
          <small>
            Ahorro por pieza: {money(Number(form.price) - finalPrice)}
          </small>
        </div>
        <FormField label="Stock disponible" error={errors.stock}>
          <Input
            name="stock"
            type="number"
            min="0"
            step="1"
            required
            value={form.stock}
            onChange={change}
            placeholder="0"
          />
        </FormField>
        <FormField label="Galería multimedia" error={errors.files}>
          <span className="product-form__upload-box">
            <Leaf size={25} />
            <span>
              {isValidatingFiles
                ? "Validando imágenes…"
                : "Elegí o agregá imágenes del producto"}
            </span>
            <small>PNG, JPG o WEBP · Hasta 50 MB en total</small>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              disabled={isSaving || isValidatingFiles}
              onChange={chooseFiles}
            />
          </span>
        </FormField>
        {(existingImages.length > 0 || files.length > 0) && (
          <div className="product-form__gallery">
            {existingImages.map((image, index) => (
              <div className="product-form__thumbnail" key={image.id}>
                <img
                  src={
                    image.file.startsWith("data:")
                      ? image.file
                      : `data:image/jpeg;base64,${image.file}`
                  }
                  alt={`Imagen actual ${index + 1}`}
                />

                <Button
                  variant="ghost-danger"
                  className="product-form__remove-image"
                  disabled={isSaving || isValidatingFiles}
                  onClick={() =>
                    setExistingImages((current) =>
                      current.filter((item) => item.id !== image.id),
                    )
                  }
                >
                  <X size={16} />
                </Button>
              </div>
            ))}
            {files.map((file, index) => (
              <div
                className="product-form__thumbnail"
                key={`${file.name}-${index}`}
              >
                <ImagePreview file={file} />
                <Button
                  variant="ghost-danger"
                  className="product-form__remove-image"
                  disabled={isSaving || isValidatingFiles}
                  onClick={() => removeFile(index)}
                >
                  <X size={16} />
                </Button>
              </div>
            ))}
          </div>
        )}
        <FormField label="Descripción del producto" error={errors.description}>
          <Textarea
            name="description"
            rows="4"
            required
            value={form.description}
            onChange={change}
            placeholder="Materiales, uso y características del producto…"
          />
        </FormField>
        <div className="product-form__actions">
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
            disabled={isSaving || isValidatingFiles}
            type="submit"
          >
            <Save size={17} />
            {isSaving ? "Guardando…" : "Guardar producto"}
          </Button>
        </div>
      </form>
    </section>
  );
}
