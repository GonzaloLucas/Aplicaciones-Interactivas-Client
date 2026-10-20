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
import { base64ToImageSrc } from "../../../../utils/imagen";
import { money } from "../../../../utils/formatters";
import {
  saveProduct,
  applyDiscount,
  deleteProductImage,
} from "../../../../services/productsService";

function validateImage(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type))
    return Promise.resolve(`${file.name}: elegí una imagen PNG, JPG o WEBP.`);
  if (!file.size)
    return Promise.resolve(`${file.name}: el archivo está vacío.`);
  if (file.size > MAX_UPLOAD_BYTES)
    return Promise.resolve(
      `${file.name}: la imagen supera el límite de 50 MB.`
    );

  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;

  return image
    .decode()
    .then(() => "")
    .catch(() => `${file.name}: la imagen está dañada o no es válida.`)
    .finally(() => URL.revokeObjectURL(url));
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

  function chooseFiles(event) {
    const chosen = Array.from(event.target.files);
    event.target.value = "";
    if (!chosen.length) return;

    setIsValidatingFiles(true);

    Promise.all(chosen.map(validateImage))
      .then((messages) => {
        const validFiles = chosen.filter((file, index) => !messages[index]);
        const nextFiles = [...files, ...validFiles];
        const totalSize = nextFiles.reduce(
          (total, file) => total + file.size,
          0
        );
        let error = messages.filter(Boolean).join(" ");

        if (totalSize > MAX_UPLOAD_BYTES) {
          error += " El total de imágenes debe ser menor a 50 MB.";
        } else {
          setFiles(nextFiles);
        }

        setErrors((current) => ({ ...current, files: error.trim() }));
      })
      .finally(() => {
        setIsValidatingFiles(false);
      });
  }

  function removeFile(index) {
    setFiles((current) =>
      current.filter((_, fileIndex) => fileIndex !== index)
    );
    setErrors((current) => ({ ...current, files: "" }));
  }

  function save(event) {
    event.preventDefault();
    if (isSaving || isValidatingFiles) return;
    const fieldErrors = validateProduct(form);
    setErrors({ ...fieldErrors, files: errors.files });
    if (Object.keys(fieldErrors).length > 0) return;
    onSavingChange(true);
    let saved;
    saveProduct(
      product?.id,
      {
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
      },
      files
    )
      .then((result) => {
        saved = result;
        const removedImages = (product?.images || []).filter(
          (image) => !existingImages.some((current) => current.id === image.id)
        );
        let deletion = Promise.resolve();
        for (const image of removedImages) {
          deletion = deletion.then(() =>
            deleteProductImage(product.id, image.id)
          );
        }
        return deletion;
      })
      .then(() => {
        if (Number(form.discount) !== Number(product?.discountPercentage || 0))
          return applyDiscount(saved.id, form.discount);
      })
      .then(() => {
        onSaved("Producto guardado correctamente.");
      })
      .catch((err) => {
        if (saved) {
          onSaved(
            `El producto se guardó, pero no se pudieron completar todos los cambios: ${err.message}`,
            "warning"
          );
        } else {
          toast.error(err.message);
        }
      })
      .finally(() => {
        onSavingChange(false);
      });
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
                  src={base64ToImageSrc(image.file, image.contentType)}
                  alt={`Imagen actual ${index + 1}`}
                />

                <Button
                  variant="ghost-danger"
                  className="product-form__remove-image"
                  disabled={isSaving || isValidatingFiles}
                  onClick={() =>
                    setExistingImages((current) =>
                      current.filter((item) => item.id !== image.id)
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
