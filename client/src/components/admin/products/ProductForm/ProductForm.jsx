import "./ProductForm.css";
import { useState } from "react";
import { toast } from "sonner";
import { Leaf, Save } from "lucide-react";
import Input from "../../../common/Input/Input";
import Textarea from "../../../common/Textarea/Textarea";
import Button from "../../../common/Button/Button";
import FormField from "../../../common/FormField/FormField";
import Select from "../../../common/Select/Select";
import { MAX_UPLOAD_BYTES } from "../../../../config/constants";
import { money, productImage } from "../../../../utils/formatters";
import {
  saveProduct,
  applyDiscount,
} from "../../../../services/productsService";

function validateProductFiles(files) {
  const totalSize = files.reduce((total, file) => total + file.size, 0);
  return totalSize > MAX_UPLOAD_BYTES
    ? "El total de imágenes debe ser menor a 50 MB."
    : "";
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
  const [errors, setErrors] = useState({});

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors((current) => ({ ...current, [event.target.name]: "" }));
  }

  async function save(event) {
    event.preventDefault();
    if (isSaving) return;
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
        files
      );
      if (Number(form.discount) !== Number(product?.discountPercentage || 0)) {
        await applyDiscount(saved.id, form.discount);
      }
      onSaved("Producto guardado correctamente.");
    } catch (err) {
      if (saved) {
        onSaved(
          `El producto se guardó, pero no se pudo aplicar el descuento: ${err.message}`,
          "warning"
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
            <span>Elegí imágenes del producto</span>
            <small>PNG, JPG o WEBP · Hasta 50 MB en total</small>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              onChange={(event) => {
                const chosen = Array.from(event.target.files);
                const fileError = validateProductFiles(chosen);
                if (fileError) {
                  setErrors((current) => ({
                    ...current,
                    files: fileError,
                  }));
                  event.target.value = "";
                  setFiles([]);
                } else {
                  setFiles(chosen);
                  setErrors((current) => ({ ...current, files: "" }));
                }
              }}
            />
          </span>
        </FormField>
        {productImage(product || {}) && (
          <img
            className="product-form__existing-photo"
            src={productImage(product)}
            alt="Imagen actual"
          />
        )}
        {files.length > 0 && (
          <p className="product-form__file-list">
            {files.map((file) => file.name).join(", ")}
          </p>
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
          <Button variant="primary" disabled={isSaving} type="submit">
            <Save size={17} />
            {isSaving ? "Guardando…" : "Guardar producto"}
          </Button>
        </div>
      </form>
    </section>
  );
}
