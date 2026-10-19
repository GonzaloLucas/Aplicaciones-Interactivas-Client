import "./DeleteConfirmation.css";
import Modal from "../Modal/Modal";
import Button from "../Button/Button";

export default function DeleteConfirmation({
  title,
  name,
  description,
  isDeleting,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal busy={isDeleting} onClose={onCancel}>
      <div className="delete-confirmation">
        <h2>{title}</h2>
        <p>
          Vas a eliminar <strong>{name}</strong>. Esta acción no se puede
          deshacer.
        </p>
        {description && <p>{description}</p>}
        <div className="delete-confirmation__actions">
          <Button variant="secondary" disabled={isDeleting} onClick={onCancel}>
            Cancelar
          </Button>
          <Button variant="danger" disabled={isDeleting} onClick={onConfirm}>
            {isDeleting ? "Eliminando…" : "Eliminar"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
