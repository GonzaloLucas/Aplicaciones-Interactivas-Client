import "./Modal.css";

export default function Modal({ children, onClose, busy = false }) {

  function closeOnOutsideClick(event) {
    if (!busy && event.target === event.currentTarget) onClose();
  }

  return (
    <div
      className="modal"
      onClick={closeOnOutsideClick}
    >
      <div className="modal__content">
        <button
          className="modal__close"
          type="button"
          disabled={busy}
          onClick={onClose}
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
