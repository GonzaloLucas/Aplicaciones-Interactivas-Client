import { useState } from "react";

export default function useModal() {
  const [modal, setModal] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  function open(selected = null) {
    setModal({ selected });
  }

  function close() {
    setModal(null);
    setIsSaving(false);
  }

  return {
    isOpen: modal !== null,
    selected: modal?.selected ?? null,
    isSaving,
    setIsSaving,
    open,
    close,
  };
}
