import "./Modal.css";
import { useEffect } from "react";

export default function Modal({ children, onClose, busy = false }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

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
